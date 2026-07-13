from bottle import template, redirect
from app.controllers.user_record import UserRecord
from app.controllers.board_record import BoardRecord


class Application():

    def __init__(self):
        self.pages = {
            'helper': self.helper,
            'home': self.home,
            'login': self.login,
            'register': self.register,
            'dashboard': self.dashboard,
            'board': self.board
        }
        self.board_record = BoardRecord()
        self.user_record = UserRecord()

    def render(self, page: str, parameter = None):
        content = self.pages.get(page, self.home)
        if not parameter:
            return content()
        else:
            return content(parameter)

    def helper(self):
        return template('app/views/html/helper.tpl')
    
    def home(self):
        return template('app/views/html/home.html')
    
    def login(self, erro=None):
        return template('app/views/html/login.tpl', erro=erro)
    
    def register(self, erro=None):
        return template('app/views/html/register.tpl', erro=erro)
    
    def dashboard(self, user=None, erro=None):
        if not user:
            return template('app/views/html/login.tpl', erro="Por favor, faça login.")
        boards_list = self.board_record.get_boards_by_user(user.id)
        users_map = {u.id: u.name for u in self.user_record.users}
        return template('app/views/html/dashboard.tpl', user=user, boards=boards_list, users_map=users_map, erro=erro)

    def board(self, user=None, board_id: str = 'default'):
        board_obj = self.board_record.get_board_by_id(board_id)
        if not board_obj:
            return redirect('/dashboard')

        # Enforça controle de acesso: apenas o proprietário (owner) ou membros podem acessar o quadro
        if board_obj.owner_id != user.id and user.id not in board_obj.members:
            return redirect('/dashboard')

        board_tasks = self.board_record.get_tasks_by_board(board_id)
        columns = self.board_record.get_columns_by_board(board_id)
        users_map = {u.id: u.name for u in self.user_record.users}
        board_name = board_obj.name if board_obj else board_id
        return template('app/views/html/board.tpl', tasks=board_tasks, columns=columns, user=user, users_map=users_map, board_id=board_id, board_name=board_name, board=board_obj)