function loadUsers() {
  return {
    users: [],
    async init() {
      const res = await fetch('data.json');
      this.users = await res.json();
    }
  }.init()
}