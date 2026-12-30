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
const smartPhoneApp = new ProjectIdea(
  "Smart Phone App",
  "A mobile application that allows users to manage their smart home devices from anywhere.",
);
smartHome.updateProjectStatus(projectStatus.SUCCESS);
smartPhoneApp.updateProjectStatus(projectStatus.SUCCESS);

const techProjectsBoard = new ProjectIdeaBoard("Tech Projects Board");
const healthProjectsBoard = new ProjectIdeaBoard("Health Projects Board");

techProjectsBoard.pin(smartHome);
healthProjectsBoard.pin(smartPhoneApp);

console.log(techProjectsBoard.formatToString());
console.log(healthProjectsBoard.formatToString());

const smartHome2 = new ProjectIdea(
  "Smart Home System",
  "An integrated system to control lighting, temperature, and security devices remotely.",
);

smartHome2.updateProjectStatus(projectStatus.FAILURE);

const techProjectsBoard2 = new ProjectIdeaBoard("Tech Projects Board");
techProjectsBoard2.pin(smartHome2);
techProjectsBoard2.unpin(smartHome2);
console.log(techProjectsBoard2.formatToString());
