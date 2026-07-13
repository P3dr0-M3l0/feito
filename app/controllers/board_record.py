import json
import re
from uuid import uuid4
from threading import Lock
from app.models.task import Task
from app.models.board import Board
from app.models.column import Column


class BoardRecord:
    """
    Responsável por gerenciar as Tasks e por salvá-las em disco
    """
    def __init__(self, json_path: str = "app/controllers/db/boards.json"):
        self.__json_path = json_path
        self.__boards = {}
        self.__lock = Lock()
        self.read()

    def default_columns(self):
        return [
            Column("pendente", "A Fazer", "bg-secondary"),
            Column("fazendo", "Em Andamento", "bg-orange-400"),
            Column("feito", "Concluído", "bg-emerald-500")
        ]

    def __ensure_board(self, board_id: str, name: str = None, owner_id: str = None):
        if board_id not in self.__boards:
            self.__boards[board_id] = Board(
                id=board_id,
                name=name,
                owner_id=owner_id,
                members=[owner_id] if owner_id else [],
                columns=self.default_columns(),
                tasks=[]
            )

    # =----------------------------------------------------
    # =--- JSON
    # =----------------------------------------------------
    
    def read(self):
        """Lê os dados no JSON e joga todas as tasks da aplicação inteira para a RAM"""
        try:
            with open(self.__json_path, 'r', encoding='utf-8') as arq:
                data = json.load(arq)
                
                if isinstance(data, dict):
                    self.__boards = {}
                    for b_id, val in data.items():
                        if isinstance(val, dict) and ("columns" in val or "tasks" in val):
                            board_tasks = []
                            for task in val.get("tasks", []):
                                board_tasks.append(
                                    Task(
                                        id        = task.get('TK_id'),
                                        board_id  = task.get('TK_board_id'),
                                        titulo    = task.get('TK_titulo'),
                                        descricao = task.get('TK_descricao'),
                                        status    = task.get('TK_status'),
                                        owner_id  = task.get('TK_owner_id')
                                    )
                                )
                            board_columns = []
                            for column in val.get("columns", []):
                                board_columns.append(
                                    Column(
                                        id    = column.get('CO_id'),
                                        name  = column.get('CO_name'),
                                        color = column.get('CO_color')
                                    )
                                )
                            if not board_columns:
                                board_columns = self.default_columns()
                            
                            self.__boards[b_id] = Board(
                                id=b_id,
                                name=val.get("name"),
                                owner_id=val.get("owner_id"),
                                members=val.get("members", []),
                                columns=board_columns,
                                tasks=board_tasks
                            )
                else:
                    self.__boards = {}
                    self.write()
        except (FileNotFoundError, json.JSONDecodeError):
            self.__boards = {}
            self.write()

    def write(self):
        """Pega toda a informação das tasks e colunas da RAM e salva em um json estruturado por board"""
        with self.__lock:
            try:    
                with open(self.__json_path, 'w', encoding='utf-8') as arq:
                    dict_save = {}
                    for b_id, board in self.__boards.items():
                        dict_save[b_id] = board.to_dict()
                    json.dump(dict_save, arq, ensure_ascii=False, indent=4, sort_keys=True)
            except Exception as e:
                print(f"\n\nErro ao salvar dados: {e}\n")


    # =----------------------------------------------------
    # =--- Manipulação de Colunas
    # =----------------------------------------------------

    def get_columns(self, board_id: str = 'default'):
        """Retorna a lista de colunas ativas de um board específico"""
        self.__ensure_board(board_id)
        cols = self.__boards[board_id].columns
        
        feito_col = None
        other_cols = []
        for col in cols:
            if col.id == 'feito':
                feito_col = col
            else:
                other_cols.append(col)
        
        if feito_col:
            return other_cols + [feito_col]
        return other_cols

    def get_columns_by_board(self, board_id: str = 'default'):
        return self.get_columns(board_id)

    def create_column(self, name: str, color: str = 'bg-primary', board_id: str = 'default'):
        """Cria uma nova coluna dinamicamente para um board específico"""
        self.__ensure_board(board_id)
        col_id = re.sub(r'[^a-zA-Z0-9_]', '', name.lower().replace(' ', '_'))
        
        if not col_id:
            return False
            
        cols = self.__boards[board_id].columns
        for col in cols:
            if col.id == col_id:
                return False

        cores_permitidas = [
            'bg-primary', 'bg-tertiary', 'bg-error', 'bg-secondary',
            'bg-emerald-500', 'bg-orange-400', 'bg-indigo-500', 'bg-pink-500'
        ]
        if color not in cores_permitidas:
            color = 'bg-primary'
        
        cols.append(Column(
            id=col_id,
            name=name,
            color=color
        ))
        self.write()
        return True

    def delete_column(self, col_id: str, board_id: str = 'default'):
        """Deleta uma coluna e move as tarefas dela para 'pendente'"""
        self.__ensure_board(board_id)
        default_ids = ['pendente', 'fazendo', 'feito']
        if col_id in default_ids:
            return False
            
        self.__boards[board_id].columns = [
            col for col in self.__boards[board_id].columns if col.id != col_id
        ]
        
        for task in self.__boards[board_id].tasks:
            if task.status == col_id:
                task.status = 'pendente'
                    
        self.write()
        return True

    def rename_column(self, col_id: str, new_name: str, board_id: str = 'default'):
        """Renomeia uma coluna específica em um board"""
        self.__ensure_board(board_id)
        if not new_name.strip():
            return False
        for col in self.__boards[board_id].columns:
            if col.id == col_id:
                col.name = new_name
                self.write()
                return True
        return False


    # =----------------------------------------------------
    # =--- Manipulação das Tarefas
    # =----------------------------------------------------

    def get_tasks_by_board(self, board_id: str = 'default'):
        """Pega a lista das tasks de um board específico"""
        self.__ensure_board(board_id)
        return self.__boards[board_id].tasks

    def update_task_status(self, task_id: str, board_id: str, new_status: str):
        """Atualiza o status de uma tarefa específica"""
        self.__ensure_board(board_id)
        list_tasks = self.__boards[board_id].tasks
        
        flag = True
        for task in list_tasks:
            if task.id == task_id:
                task.status = new_status
                flag = False
                break
        if flag:
            return False
        
        self.write()
        return True
    
    def create_task(self, titulo: str, descricao: str, board_id: str = 'default', status: str = 'pendente', owner_id: str = None):
        """Cria uma task nova"""
        self.__ensure_board(board_id)
        task = Task(
            id         = str(uuid4()),
            board_id   = board_id,
            titulo     = titulo,
            descricao  = descricao,
            status     = status,
            owner_id   = owner_id
        )
        
        self.__boards[board_id].tasks.append(task)
        self.write()
        return task

    # =----------------------------------------------------
    # =--- Manipulação das Boards
    # =----------------------------------------------------

    def get_boards_by_user(self, user_id: str):
        """Retorna os boards aos quais o usuário tem acesso (como owner ou membro)"""
        user_boards = []
        for b_id, board_data in self.__boards.items():
            if board_data.owner_id == user_id or user_id in board_data.members:
                user_boards.append(board_data)
        return user_boards

    def create_board(self, board_name: str, owner_id: str):
        """Cria um novo board gerando um ID técnico curto aleatório de 8 dígitos"""
        candidate_id = uuid4().hex[:8]
        while candidate_id in self.__boards:
            candidate_id = uuid4().hex[:8]
            
        self.__ensure_board(candidate_id, name=board_name, owner_id=owner_id)
        self.write()
        return candidate_id

    def get_board_by_id(self, board_id: str):
        """Busca o objeto Board pelo ID técnico"""
        return self.__boards.get(board_id)

    def add_member(self, board_id: str, member_id: str):
        """Adiciona um membro ao board"""
        self.__ensure_board(board_id)
        if member_id not in self.__boards[board_id].members:
            self.__boards[board_id].members.append(member_id)
            self.write()
            return True
        return False

    def update_task(self, task_id: str, board_id: str, titulo: str, descricao: str):
        """Atualiza o título e a descrição de uma tarefa"""
        self.__ensure_board(board_id)
        list_tasks = self.__boards[board_id].tasks
        for task in list_tasks:
            if task.id == task_id:
                task.titulo = titulo
                task.descricao = descricao
                self.write()
                return task
        return False

    def delete_task(self, task_id: str, board_id: str):
        """Deleta uma task"""
        self.__ensure_board(board_id)
        list_tasks = self.__boards[board_id].tasks
        
        flag = True
        for task in list_tasks:
            if task.id == task_id:
                list_tasks.remove(task)
                flag = False
                break
        if flag:
            return False
        
        self.write()
        return True
