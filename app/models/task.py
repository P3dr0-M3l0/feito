class Task:
    def __init__(self, id: str, board_id: str, titulo: str, descricao: str, status: str = 'pendente', owner_id: str = None):
        self.__id = id
        self.__board_id = board_id
        self.__titulo = titulo
        self.__descricao = descricao
        self.__status = status
        self.__owner_id = owner_id
        
    @property
    def id(self):
        return self.__id
    
    @property
    def board_id(self):
        return self.__board_id
    
    @property
    def titulo(self):
        return self.__titulo

    @titulo.setter
    def titulo(self, novo_titulo: str):
        self.__titulo = novo_titulo
    
    @property
    def descricao(self):
        return self.__descricao

    @descricao.setter
    def descricao(self, nova_descricao: str):
        self.__descricao = nova_descricao
    
    @property
    def status(self):
        return self.__status
    
    @status.setter
    def status(self, novo_status: str):
        self.__status = novo_status

    @property
    def owner_id(self):
        return self.__owner_id

    @owner_id.setter
    def owner_id(self, novo_owner_id: str):
        self.__owner_id = novo_owner_id
    
    def to_dict(self):
        task_dict = {
            'TK_id': self.__id,
            'TK_board_id': self.__board_id,
            'TK_titulo': self.__titulo,
            'TK_descricao': self.__descricao,
            'TK_status': self.__status,
            'TK_owner_id': self.__owner_id
        }
        return task_dict