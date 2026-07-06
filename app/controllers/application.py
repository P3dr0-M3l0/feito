from bottle import template


class Application():

    def __init__(self):
        self.pages = {
            'home': self.home,
            'helper': self.helper
        }


    def render(self,page):
       content = self.pages.get(page, self.home)
       return content()


    def helper(self):
        return template('app/views/html/helper')
    

    def home(self):
        return template('app/views/html/home.html')
