from bottle import template
from app.controllers.board_record import BoardRecord

class Application():

    def __init__(self):
        self.pages = {
            'home': self.home,
            'helper': self.helper,
            'board': self.board
        }
        self.task_record = BoardRecord()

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

    def board(self, board_id: str = 'default'):
        board_tasks = self.task_record.get_tasks_by_board(board_id)
        columns = self.task_record.get_columns_by_board(board_id)
        return template('app/views/html/board.tpl', tasks=board_tasks, columns=columns)