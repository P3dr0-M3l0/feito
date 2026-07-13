class Column:
    def __init__(self, id: str, name: str, color: str):
        self.__id = id
        self.__name = name
        self.__color = color
        
    @property
    def id(self):
        return self.__id
    
    @property
    def name(self):
        return self.__name
    
    @name.setter
    def name(self, value):
        self.__name = value
    
    @property
    def color(self):
        return self.__color
    
    @color.setter
    def color(self, value):
        self.__color = value
    
    def to_dict(self) -> dict:
        return {
            "CO_id": self.__id,
            "CO_name": self.__name,
            "CO_color": self.__color
        }