import json
import re
from uuid import uuid4
from threading import Lock
from app.models.task import Task
from app.models.column import Column


class TaskRecord:
    """
    Responsável por gerenciar as Tasks e por salvá-las em disco
    """
    def __init__(self, json_path: str = "app/controllers/db/tasks.json"):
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

    def __ensure_board(self, board_id: str):
        if board_id not in self.__boards:
            self.__boards[board_id] = {
                "columns": self.default_columns(),
                "tasks": []
            }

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
                            self.__boards[b_id] = {
                                "columns": [],
                                "tasks": []
                            }
                            # Carrega as tarefas
                            for task in val.get("tasks", []):
                                self.__boards[b_id]["tasks"].append(
                                    Task(
                                        id        = task.get('TK_id'),
                                        board_id  = task.get('TK_board_id'),
                                        titulo    = task.get('TK_titulo'),
                                        descricao = task.get('TK_descricao'),
                                        status    = task.get('TK_status')
                                    )
                                )
                            # Carrega as colunas
                            for column in val.get("columns", []):
                                self.__boards[b_id]["columns"].append(
                                    Column(
                                        id    = column.get('CO_id'),
                                        name  = column.get('CO_name'),
                                        color = column.get('CO_color')
                                    )
                                )
                            # Garante colunas padrão caso a lista esteja vazia
                            if not self.__boards[b_id]["columns"]:
                                self.__boards[b_id]["columns"] = self.default_columns()
                else:
                    self.__boards = {"default": {"columns": self.default_columns(), "tasks": []}}
                    self.write()
        except (FileNotFoundError, json.JSONDecodeError):
            self.__boards = {"default": {"columns": self.default_columns(), "tasks": []}}
            self.write()

    def write(self):
        """Pega toda a informação das tasks e colunas da RAM e salva em um json estruturado por board"""
        with self.__lock:
            try:    
                with open(self.__json_path, 'w', encoding='utf-8') as arq:
                    dict_save = {}
                    for b_id, board_data in self.__boards.items():
                        lista_dict_tasks = []
                        for task in board_data["tasks"]:
                            lista_dict_tasks.append(task.to_dict())
                        lista_dict_columns = []
                        for column in board_data["columns"]:
                            lista_dict_columns.append(column.to_dict())
                        dict_save[b_id] = {
                            "columns": lista_dict_columns,
                            "tasks": lista_dict_tasks
                        }
                    json.dump(dict_save, arq, ensure_ascii=False, indent=4, sort_keys=True)
            except Exception as e:
                print(f"\n\nErro ao salvar dados: {e}\n")


    # =----------------------------------------------------
    # =--- Manipulação de Colunas
    # =----------------------------------------------------

    def get_columns(self, board_id: str = 'default'):
        """Retorna a lista de colunas ativas de um board específico"""
        self.__ensure_board(board_id)
        cols = self.__boards[board_id]["columns"]
        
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

    # Mantém compatibilidade com outros nomes possíveis
    def get_columns_by_board(self, board_id: str = 'default'):
        return self.get_columns(board_id)

    def create_column(self, name: str, color: str = 'bg-primary', board_id: str = 'default'):
        """Cria uma nova coluna dinamicamente para um board específico"""
        self.__ensure_board(board_id)
        col_id = re.sub(r'[^a-zA-Z0-9_]', '', name.lower().replace(' ', '_'))
        
        if not col_id:
            return False
            
        cols = self.__boards[board_id]["columns"]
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
            
        self.__boards[board_id]["columns"] = [
            col for col in self.__boards[board_id]["columns"] if col.id != col_id
        ]
        
        for task in self.__boards[board_id]["tasks"]:
            if task.status == col_id:
                task.status = 'pendente'
                    
        self.write()
        return True

    def rename_column(self, col_id: str, new_name: str, board_id: str = 'default'):
        """Renomeia uma coluna específica em um board"""
        self.__ensure_board(board_id)
        if not new_name.strip():
            return False
        for col in self.__boards[board_id]["columns"]:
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
        return self.__boards[board_id]["tasks"]

    def update_task_status(self, task_id: str, board_id: str, new_status: str):
        """Atualiza o status de uma tarefa específica"""
        self.__ensure_board(board_id)
        list_tasks = self.__boards[board_id]["tasks"]
        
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
    
    def create_task(self, titulo: str, descricao: str, board_id: str = 'default', status: str = 'pendente'):
        """Cria uma task nova"""
        self.__ensure_board(board_id)
        task = Task(
            id        = str(uuid4()),
            board_id  = board_id,
            titulo    = titulo,
            descricao = descricao,
            status    = status
        )
        
        self.__boards[board_id]["tasks"].append(task)
        self.write()
        return task

    def update_task(self, task_id: str, board_id: str, titulo: str, descricao: str):
        """Atualiza o título e a descrição de uma tarefa"""
        self.__ensure_board(board_id)
        list_tasks = self.__boards[board_id]["tasks"]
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
        list_tasks = self.__boards[board_id]["tasks"]
        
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
