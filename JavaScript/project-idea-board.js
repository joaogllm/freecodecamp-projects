const projectStatus = {
  PENDING: {
    description: "Pending Execution",
  },
  SUCCESS: {
    description: "Executed Successfully",
  },
  FAILURE: {
    description: "Execution Failed",
  },
};

class ProjectIdea {
  constructor(title, description) {
    this.title = title;
    this.description = description;
    this.status = projectStatus.PENDING;
  }
  updateProjectStatus(newStatus) {
    this.status = newStatus;
  }
}

class ProjectIdeaBoard {
  constructor(title) {
    this.title = title;
    this.ideas = [];
  }
  pin(projectIdea) {
    this.ideas.push(projectIdea);
  }
  unpin(projectIdea) {
    this.ideas = this.ideas.filter((idea) => idea !== projectIdea);
  }
  count() {
    return this.ideas.length;
  }
  formatToString() {
    const header = `${this.title} has ${this.count()} idea(s)`;
    const lines = this.ideas.map(
      (idea) =>
        `${idea.title} (${idea.status.description}) - ${idea.description}\n`,
    );
    return `${header}\n${lines.join("")}`;
  }
}
const board = new ProjectIdeaBoard("My Projects");

const idea1 = new ProjectIdea(
  "Smart Home System",
  "Control lighting, temperature and security remotely.",
);
const idea2 = new ProjectIdea(
  "Recipe Planner",
  "Plan weekly meals and generate a shopping list.",
);

board.pin(idea1);
board.pin(idea2);

idea1.updateProjectStatus(projectStatus.SUCCESS);

console.log(board.formatToString());
