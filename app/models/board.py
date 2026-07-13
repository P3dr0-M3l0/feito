class Board:
    def __init__(self, id: str, name: str = None, owner_id: str = None, members: list = None, columns: list = None, tasks: list = None):
        self.__id = id
        self.__name = name if name is not None else id
        self.__owner_id = owner_id
        self.__members = members if members is not None else []
        self.__columns = columns if columns is not None else []
        self.__tasks = tasks if tasks is not None else []

    @property
    def id(self):
        return self.__id

    @property
    def name(self):
        return self.__name

    @name.setter
    def name(self, new_name: str):
        self.__name = new_name

    @property
    def owner_id(self):
        return self.__owner_id

    @owner_id.setter
    def owner_id(self, new_owner_id: str):
        self.__owner_id = new_owner_id

    @property
    def members(self):
        return self.__members

    @property
    def columns(self):
        return self.__columns

    @columns.setter
    def columns(self, new_columns: list):
        self.__columns = new_columns

    @property
    def tasks(self):
        return self.__tasks

    @tasks.setter
    def tasks(self, new_tasks: list):
        self.__tasks = new_tasks

    def to_dict(self):
        return {
            'name': self.__name,
            'owner_id': self.__owner_id,
            'members': self.__members,
            'columns': [c.to_dict() for c in self.__columns],
            'tasks': [t.to_dict() for t in self.__tasks]
        }
