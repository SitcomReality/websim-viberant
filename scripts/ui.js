export class UIComponents {
  renderPostList(posts) {
    return `
      <div class="post-list">
        ${posts.map(post => this.renderPostItem(post)).join('')}
      </div>
    `;
  }

  renderPostItem(post) {
    return `
      <article class="post ${post.type}-post">
        <h2>${post.title}</h2>
        <time datetime="${post.date}">${new Date(post.date).toLocaleDateString()}</time>
        <div class="post-content">${post.content}</div>
      </article>
    `;
  }
}