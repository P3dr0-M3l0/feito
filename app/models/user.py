import re


class User:
    def __init__(self, id: str, name: str, username: str, password_hash: str):
        self.__id = id
        self.__name = name
        self.__username = username
        self.__password_hash = password_hash


    @property
    def id(self):
        return self.__id
    
    @property
    def name(self):
        return self.__name
    
    @name.setter
    def name(self, new_name: str):
        if not isinstance(new_name, str):
            return False
        if len(new_name) > 100:
            return False
        self.__name = new_name
        return True
    
    @property
    def username(self):
        return self.__username
    
    @username.setter
    def username(self, new_username: str):
        if not isinstance(new_username, str):
            return False
        if not re.match(r'^[a-z0-9_]+$', new_username):
            return False
        self.__username = new_username
        return True
    
    @property
    def password_hash(self):
        return self.__password_hash