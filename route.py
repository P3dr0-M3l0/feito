import re
import json
import os
from app.controllers.application import Application
from bottle import Bottle, route, run, request, static_file
from bottle import redirect, template, response
from bottle_websocket import websocket, GeventWebSocketServer


app = Bottle()
ctl = Application()
SESSION_SECRET = os.getenv('SESSION_SECRET', 'chave_super_secreta')
conexoes_por_board = {}

def notificar_clientes(board_id, dados):
    """Envia uma mensagem JSON para todos os clientes conectados no board_id especificado"""
    if board_id in conexoes_por_board:
        mensagem = json.dumps(dados)
        for client in list(conexoes_por_board[board_id]):
            try:
                client.send(mensagem)
            except Exception:
                try:
                    conexoes_por_board[board_id].remove(client)
                except ValueError:
                    pass

@app.route('/ws/<board_id>', apply=[websocket])
def handle_websocket(ws, board_id):
    """Gerencia conexões WebSocket por ID de board com controle de acesso"""
    user_id = request.get_cookie('session_id', secret=SESSION_SECRET)
    board = ctl.board_record.get_board_by_id(board_id)

    if not user_id or not board or (board.owner_id != user_id and user_id not in board.members):
        ws.close()
        return

    if board_id not in conexoes_por_board:
        conexoes_por_board[board_id] = []
    conexoes_por_board[board_id].append(ws)
    try:
        while True:
            msg = ws.receive()
            if msg is None:
                break
    finally:
        if board_id in conexoes_por_board and ws in conexoes_por_board[board_id]:
            conexoes_por_board[board_id].remove(ws)


#-----------------------------------------------------------------------------
# Rotas:

@app.route('/static/<filepath:path>')
def serve_static(filepath):
    return static_file(filepath, root='./app/static')

@app.route('/helper')
def helper(info= None):
    return ctl.render('helper')


#-----------------------------------------------------------------------------
# Suas rotas aqui:

# ---------------
# Rotas de Página

@app.route('/', method='GET')
def default_home():
    return ctl.render("home")

@app.route('/home', method='GET')
def action_home():
    return ctl.render("home")
    
@app.route('/register', method='GET')
def action_register():
    return ctl.render("register")

@app.route('/login', method='GET')
def action_login():
    return ctl.render("login")
    
@app.route('/dashboard', method='GET')
def action_dashboard():
    user_id = request.get_cookie('session_id', secret=SESSION_SECRET)
    if user_id is None:
        redirect('/login')
    else:
        target_user = ctl.user_record.get_user_by_id(user_id)
        if target_user is not None:
            return ctl.dashboard(target_user)
        redirect('/login')

@app.route('/board', method='GET')
def action_board():
    user_id = request.get_cookie('session_id', secret=SESSION_SECRET)
    if user_id is None:
        redirect('/login')
    else:
        target_user = None
        for user in ctl.user_record.users:
            if user.id == user_id:
                target_user = user
                break
        if target_user is not None:
            board = request.query.get('board_id', 'default')
            return ctl.board(user=target_user, board_id=board)
        redirect('/register')

# ----------------
# Rotas das Board

@app.route('/board/create', method='POST')
def action_create_board():
    user_id = request.get_cookie('session_id', secret=SESSION_SECRET)
    if user_id is None:
        return redirect('/login')
    
    board_name = request.forms.get('board_name')
    if board_name and board_name.strip():
        generated_id = ctl.board_record.create_board(board_name, user_id)
        if generated_id:
            return redirect(f'/board?board_id={generated_id}')
        else:
            user = ctl.user_record.get_user_by_id(user_id)
            return ctl.dashboard(user, erro="Não foi possível criar o quadro.")
    return redirect('/dashboard')

@app.route('/task/create', method='POST')
def action_create_task():
    user_id  = request.get_cookie('session_id', secret=SESSION_SECRET)
    titulo   = request.forms.get('titulo')
    descricao = request.forms.get('descricao')
    status   = request.forms.get('status', 'pendente')
    board_id = request.forms.get('board_id', 'default')

    task = ctl.board_record.create_task(titulo=titulo,
                                       descricao=descricao,
                                       board_id=board_id,
                                       status=status,
                                       owner_id=user_id)
    if task:
        notificar_clientes(board_id, {
            "acao": "tarefa_criada",
            "task": task.to_dict()
        })
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': True, 'task': task.to_dict() if task else None}
    redirect(f'/board?board_id={board_id}')

@app.route('/task/edit', method='POST')
def action_edit_task():
    task_id  = request.forms.get('task_id')
    titulo   = request.forms.get('titulo')
    descricao = request.forms.get('descricao')
    board_id = request.forms.get('board_id', 'default')

    task = ctl.board_record.update_task(task_id, board_id, titulo, descricao)
    if task:
        notificar_clientes(board_id, {
            "acao": "tarefa_editada",
            "task": task.to_dict()
        })
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': bool(task), 'task': task.to_dict() if task else None}
    return redirect(f'/board?board_id={board_id}')

@app.route('/task/delete', method='POST')
def action_delete_task():
    task_id  = request.forms.get('task_id')
    board_id = request.forms.get('board_id', 'default')

    success = ctl.board_record.delete_task(task_id, board_id)
    if success:
        notificar_clientes(board_id, {
            "acao": "tarefa_deletada",
            "task_id": task_id
        })
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': success}
    return redirect(f'/board?board_id={board_id}')

@app.route('/task/update', method='POST')
def action_update_task():
    task_id    = request.forms.get('task_id')
    board_id   = request.forms.get('board_id', 'default')
    new_status = request.forms.get('new_status')

    success = ctl.board_record.update_task_status(task_id, board_id, new_status)
    if success:
        notificar_clientes(board_id, {
            "acao": "tarefa_movida",
            "task_id": task_id,
            "new_status": new_status
        })
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': success}
    return redirect(f'/board?board_id={board_id}')

@app.route('/column/create', method='POST')
def action_create_column():
    column_name  = request.forms.get('column_name')
    column_color = request.forms.get('column_color', 'bg-primary')
    board_id     = request.forms.get('board_id', 'default')
    success = False
    if column_name:
        success = ctl.board_record.create_column(column_name, column_color, board_id)
    if success:
        col_id = re.sub(r'[^a-zA-Z0-9_]', '', column_name.lower().replace(' ', '_')) if column_name else ''
        notificar_clientes(board_id, {
            "acao": "coluna_criada",
            "column": {'id': col_id, 'name': column_name, 'color': column_color}
        })
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        col_id = re.sub(r'[^a-zA-Z0-9_]', '', column_name.lower().replace(' ', '_')) if column_name else ''
        return {'success': success, 'column': {'id': col_id, 'name': column_name, 'color': column_color} if success else None}
    return redirect(f'/board?board_id={board_id}')

@app.route('/column/delete', method='POST')
def action_delete_column():
    column_id = request.forms.get('column_id')
    board_id  = request.forms.get('board_id', 'default')
    success = False
    if column_id:
        success = ctl.board_record.delete_column(column_id, board_id)
    if success:
        notificar_clientes(board_id, {
            "acao": "coluna_deletada",
            "column_id": column_id
        })
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': success}
    return redirect(f'/board?board_id={board_id}')

@app.route('/column/rename', method='POST')
def action_rename_column():
    column_id   = request.forms.get('column_id')
    column_name = request.forms.get('column_name')
    board_id    = request.forms.get('board_id', 'default')
    success = False
    if column_id and column_name:
        success = ctl.board_record.rename_column(column_id, column_name, board_id)
    if success:
        notificar_clientes(board_id, {
            "acao": "coluna_renomeada",
            "column_id": column_id,
            "column_name": column_name
        })
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': success}
    return redirect(f'/board?board_id={board_id}')

@app.route('/board/add_member', method='POST')
def action_board_add_member():
    user_id = request.get_cookie('session_id', secret=SESSION_SECRET)
    if not user_id:
        return {'success': False, 'error': 'Usuário não autenticado'}

    board_id = request.forms.get('board_id')
    username = request.forms.get('username')

    if not board_id or not username:
        return {'success': False, 'error': 'Parâmetros inválidos'}

    board = ctl.board_record.get_board_by_id(board_id)
    if not board:
        return {'success': False, 'error': 'Quadro não encontrado'}

    if board.owner_id != user_id:
        return {'success': False, 'error': 'Apenas o proprietário do quadro pode convidar membros'}

    invited_user = ctl.user_record.get_user_by_username(username)
    if not invited_user:
        return {'success': False, 'error': 'Usuário não encontrado'}

    if invited_user.id == board.owner_id:
        return {'success': False, 'error': 'O proprietário já é membro do quadro'}

    success = ctl.board_record.add_member(board_id, invited_user.id)
    if not success:
        return {'success': False, 'error': 'Usuário já é membro deste quadro'}

    notificar_clientes(board_id, {
        "acao": "membro_adicionado",
        "member": {
            "id": invited_user.id,
            "name": invited_user.name,
            "initial": invited_user.name[0].upper() if invited_user.name else '?'
        }
    })

    return {'success': True}

# ----------------
# Rotas de Cadasto

@app.route('/user/create', method='POST')
def action_create_user():
    name     = request.forms.get('name')
    username = request.forms.get('username')
    password = request.forms.get('password')
    erro = None
    try:
        ctl.user_record.register_user(name, username, password)
    except Exception as e:
        erro = str(e)
    if erro:
        return ctl.render('register', erro)
    return redirect('/login')
        
@app.route('/logout', method='GET')
def action_user_logout():
    response.set_cookie('session_id', '', secret=SESSION_SECRET, path='/')
    return redirect('/login')

# --------------
# Rotas de Login

@app.route('/user/login', method='POST')
def action_user_login():
    username = request.forms.get('username')
    password = request.forms.get('password')
    erro = None
    user = None
    try:
        user = ctl.user_record.authenticate_user(username, password)
        if not user:
            erro = "Usuário ou senha incorretos."
    except Exception as e:
        erro = str(e)
    if erro:
        return ctl.render('login', erro)
    response.set_cookie('session_id', user.id, secret=SESSION_SECRET, path='/')
    return redirect('/dashboard')
    
#-----------------------------------------------------------------------------


if __name__ == '__main__':

    run(app, host='0.0.0.0', port=8080, debug=True, server=GeventWebSocketServer)
