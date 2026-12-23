class PortfolioModel {
    constructor() {
        this.profile = {
            name: "GhostCode",
            title: "Web Developer",
            bio: "I am a passionate web developer with experience in creating responsive and user-friendly websites. I specialize in HTML, CSS, and JavaScript, and I enjoy bringing creative ideas to life through code.",
        };
        this.skills = [
            "HTML", "CSS3", "JavaScript", "PHP", "MSQL", "Linux / Ubuntu", "Apache2", "Git & Github"
        ];
        this.projects = [
            {
                id: 1,
                title: "IT Ticketing Logging System",
                description: "Web-based IT ticketing logging system for tracking and managing IT support requests.",
                tech: "HTML, CSS, JavaScript, PHP, MySQL",
            },
            {
                id: 2,
                title: "Inventory Management Logging System",
                description: "A simple inventory management system for tracking and managing stock levels.",
                tech: "HTML, CSS, JavaScript, PHP, MySQL",
            },
            {
                id: 3,
                title: "DITO Printer Monitoring System",
                description: "A web-based printer monitoring system for tracking printer status and usage.",
                tech: "HTML, CSS, JavaScript, PHP, MySQL",
            }
        ];
    }
    getProfile() {
        return this.profile;
    }

    getSkills() {
        return this.skills;
    }

    getProjects(category = "all") {
        if (category === "all") {
            return this.projects;
        }
        return this.projects.filter(project => project.category === category);
    }
}