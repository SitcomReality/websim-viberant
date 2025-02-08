export class StateManager {
  constructor() {
    this.posts = [];
  }

  async fetchPosts() {
    // Simulated API call
    return [
      {
        id: 1,
        title: 'First Post',
        content: 'Welcome to Viberant!',
        type: 'text',
        date: new Date().toISOString()
      }
    ];
  }
}