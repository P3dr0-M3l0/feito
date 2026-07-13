import re


class User:
    def __init__(self, id: str, name: str, username: str, salt: str, password_hash: str):
        self.__id = id
        self.__salt = salt
        self.name = name
        self.username = username
        self.__password_hash = password_hash


    @property
    def id(self):
        return self.__id
    
    @property
    def salt(self):
        return self.__salt
    
    @property
    def name(self):
        return self.__name
    
    @name.setter
    def name(self, new_name: str):
        if not isinstance(new_name, str):
            raise ValueError("O nome deve ser uma string de texto.")
        if len(new_name) > 100 or len(new_name) < 5:
            raise ValueError("O nome deve ter entre 5 e 100 caracteres.")
        self.__name = new_name
    
    @property
    def username(self):
        return self.__username
    
    @username.setter
    def username(self, new_username: str):
        if not isinstance(new_username, str):
            raise ValueError("O nome de usuário deve ser uma string de texto.")
        if len(new_username) > 100 or len(new_username) < 5:
            raise ValueError("O nome de usuário deve ter entre 5 e 100 caracteres.")
        if not re.match(r'^[a-z0-9_]+$', new_username):
            raise ValueError("O nome de usuário só pode conter letras minúsculas, números e sublinhados (_).")
        self.__username = new_username
    
    @property
    def password_hash(self):
        return self.__password_hash
    
    def to_dict(self):
        return {
            'US_id': self.__id,
            'US_salt': self.__salt,
            'US_username': self.__username,
            'US_name': self.__name,
            'US_password': self.__password_hash
        }