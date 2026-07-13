import re
import json
import hashlib
from uuid import uuid4
from threading import Lock
from app.models.user import User


class UserRecord:
    def __init__(self, json_path: str = "app/controllers/db/users.json"):
        self.__json_path = json_path
        self.__lock = Lock()
        self.__users = []
        self.read()
    
    @property
    def users(self):
        return self.__users
        
    # =----------------------------------------------------
    # =--- JSON
    # =----------------------------------------------------
    
    def read(self):
        """Abre o JSON de users, lê os usuários e joga tudo na RAM"""
        try:
            with open(self.__json_path, 'r', encoding='utf-8') as arq:
                data = json.load(arq)
                for user in data:
                    self.__users.append(
                        User(
                            id            = user.get('US_id'),
                            salt          = user.get('US_salt'),
                            username      = user.get('US_username'),
                            name          = user.get('US_name'),
                            password_hash = user.get('US_password')
                        )
                    )
        except (FileNotFoundError, json.JSONDecodeError):
            self.__users = []
            self.write()
            
    def write(self):
        """Salva os users no JSON"""
        with self.__lock:
            try:
                with open(self.__json_path, 'w', encoding='utf-8') as arq:
                    list_dict_users = []
                    for user in self.__users:
                        list_dict_users.append(user.to_dict())
                    json.dump(list_dict_users, arq, ensure_ascii=False, indent=4, sort_keys=True)
            except Exception as e:
                print(f"\n\nErro ao salvar dados: {e}\n")
                
    # =----------------------------------------------------
    # =--- Manipulação de Usuários
    # =----------------------------------------------------
    
    @staticmethod
    def __gerar_hash(salt: str, password: str) -> str:
        final_password = salt + password
        return hashlib.sha256(final_password.encode('utf-8')).hexdigest()
    
    def register_user(self, name: str, username: str, password: str):
        if not isinstance(name, str) or not isinstance(username, str) or not isinstance(password, str):
            raise ValueError("Os campos de entrada devem ser strings de texto.")
        if len(password) > 100 or len(password) < 8:
            raise ValueError("A senha deve ter entre 8 e 100 caracteres.")
        if not re.match(r'^[a-zA-Z0-9_]+$', password):
            raise ValueError("A senha só pode conter letras, números e sublinhados (_).")
        for u in self.__users:
            if u.username == username:
                raise ValueError("Nome de usuário indisponível.")

        salt = uuid4().hex
        new_user = User(
            id = str(uuid4()),
            salt= salt,
            name= name,
            username = username,
            password_hash = self.__gerar_hash(salt, password)
        )
        self.__users.append(new_user)
        self.write()
        return new_user

    def authenticate_user(self, username: str, password: str):
        target_user = False
        for user in self.__users:
            if user.username == username:
                target_user = user
        
        if target_user is False:
            return False
        
        password_hash = self.__gerar_hash(target_user.salt, password)
        if password_hash != target_user.password_hash:
            return False
        return target_user

    # =----------------------------------------------------
    # =--- Get User
    # =----------------------------------------------------
    
    def get_user_by_id(self, user_id: str):
        for user in self.__users:
            if user.id == user_id:
                return user
        return None

    def get_user_by_username(self, username: str):
        for user in self.__users:
            if user.username.lower() == username.lower():
                return user
        return None