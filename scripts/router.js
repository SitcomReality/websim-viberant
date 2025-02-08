export class Router {
  constructor() {
    this.routes = new Map();
  }

  addRoute(name, path, title, handler) {
    this.routes.set(path, { title, handler });
  }

  async navigate(path, pushState = true) {
    const route = this.routes.get(path) || this.routes.get('/');
    
    if (pushState) {
      history.pushState({}, '', path);
    }
    
    document.title = route.title;
    const content = await route.handler();
    document.getElementById('content-area').innerHTML = content;
  }
}