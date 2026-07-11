from app.controllers.application import Application
from bottle import Bottle, route, run, request, static_file
from bottle import redirect, template, response


app = Bottle()
ctl = Application()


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

@app.route('/', method='GET')
def default_home():
    return ctl.render("home")

@app.route('/home', method='GET')
def action_home():
    return ctl.render("home")

@app.route('/board', method='GET')
def action_board():
    return ctl.render("board")

# ----------------
import re

# Rotas das tasks
@app.route('/task/create', method='POST')
def action_create_task():
    titulo = request.forms.get('titulo')
    descricao = request.forms.get('descricao')
    status = request.forms.get('status', 'pendente')
    
    task = ctl.task_record.create_task(titulo=titulo,
                                       descricao=descricao,
                                       board_id='default',
                                       status=status)
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': True, 'task': task.to_dict() if task else None}
    redirect('/board')

@app.route('/task/edit', method='POST')
def action_edit_task():
    task_id = request.forms.get('task_id')
    titulo = request.forms.get('titulo')
    descricao = request.forms.get('descricao')
    board_id = request.forms.get('board_id', 'default')
    
    task = ctl.task_record.update_task(task_id, board_id, titulo, descricao)
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': bool(task), 'task': task.to_dict() if task else None}
    redirect('/board')
    
@app.route('/task/delete', method='POST')
def action_delete_task():
    task_id = request.forms.get('task_id')
    board_id = request.forms.get('board_id')
    
    success = ctl.task_record.delete_task(task_id, board_id)
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': success}
    redirect('/board')
    
@app.route('/task/update', method='POST')
def action_update_task():
    task_id = request.forms.get('task_id')
    board_id = request.forms.get('board_id')
    new_status = request.forms.get('new_status')
    
    success = ctl.task_record.update_task_status(task_id, board_id, new_status)
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': success}
    redirect('/board')

@app.route('/column/create', method='POST')
def action_create_column():
    column_name = request.forms.get('column_name')
    column_color = request.forms.get('column_color', 'bg-primary')
    success = False
    if column_name:
        success = ctl.task_record.create_column(column_name, column_color)
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        col_id = re.sub(r'[^a-zA-Z0-9_]', '', column_name.lower().replace(' ', '_')) if column_name else ''
        return {'success': success, 'column': {'id': col_id, 'name': column_name, 'color': column_color} if success else None}
    redirect('/board')

@app.route('/column/delete', method='POST')
def action_delete_column():
    column_id = request.forms.get('column_id')
    success = False
    if column_id:
        success = ctl.task_record.delete_column(column_id)
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': success}
    redirect('/board')

@app.route('/column/rename', method='POST')
def action_rename_column():
    column_id = request.forms.get('column_id')
    column_name = request.forms.get('column_name')
    success = False
    if column_id and column_name:
        success = ctl.task_record.rename_column(column_id, column_name)
    if request.headers.get('Accept') == 'application/json' or request.is_ajax:
        return {'success': success}
    redirect('/board')


#-----------------------------------------------------------------------------


if __name__ == '__main__':

    run(app, host='0.0.0.0', port=8080, debug=True)
