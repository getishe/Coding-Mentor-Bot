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
    ((this.title = title), (this.description = description));
    this.status = projectStatus.PENDING;
  }

  updateProjectStatus(status) {
    if (status === projectStatus.SUCCESS) {
      this.status = status;
    } else if (status === projectStatus.FAILURE) {
      this.status = status;
    } else if (status === projectStatus.PENDING) {
      this.status = status;
    }
  }
}

class ProjectIdeaBoard {
  constructor(title) {
    this.title = title;
    this.ideas = [];
  }

  pin(Project) {
    this.ideas.push(Project);
  }
  unpin(Project) {
    const nums = this.ideas.findIndex(
      (element) => Project.title === element.title,
    );
    if (nums !== -1) {
      this.ideas.splice(nums, 1);
    }
  }
  count() {
    return `${this.title} has ${this.ideas.length} idea(s)\n`;
  }
  formatToString() {
    if (this.ideas.length === 0) {
      return this.count();
    }

    const ideas = this.ideas
      .map(
        (idea) =>
          `${idea.title} (${idea.status.description}) - ${idea.description}`,
      )
      .join("\n");

    return `${this.count().trimEnd()}\n${ideas}\n`;
  }
}
const smartHome = new ProjectIdea(
  "Smart Home System",
  "An integrated system to control lighting, temperature, and security devices remotely.",
);
const techProjectsBoard = new ProjectIdeaBoard("Tech Projects Board");

techProjectsBoard.pin(smartHome);
console.log(techProjectsBoard.formatToString());
