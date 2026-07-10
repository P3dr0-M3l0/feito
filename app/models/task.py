class Task:
    def __init__(self, id, board_id, titulo, descricao, status):
        self.__id = id
        self.__board_id = board_id
        self.__titulo = titulo
        self.__descricao = descricao
        self.__status = status
        
    @property
    def id(self):
        return self.__id
    
    @property
    def board_id(self):
        return self.__board_id
    
    @property
    def titulo(self):
        return self.__titulo
    
    @property
    def descricao(self):
        return self.__descricao
    
    @property
    def status(self):
        return self.__status
    
    def to_dict(self):
        task_dict = {
            'TK_id': self.__id,
            'TK_board_id': self.__board_id,
            'TK_titulo': self.__titulo,
            'TK_descricao': self.__descricao,
            'TK_status': self.__status
        }
        return task_dict