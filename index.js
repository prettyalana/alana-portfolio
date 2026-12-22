const winterMonths = [12, 1, 2];
const springMonths = [3, 4, 5];
const summerMonths = [6, 7, 8];
const fallMonths = [9, 10, 11];

// snowflake images
const snowflakeAssets = [
  "images/snowflake1.svg",
  "images/snowflake2.svg",
  "images/snowflake3.svg",
];

function seasonsChange() {
  const month = new Date().getMonth() + 1;

  if (winterMonths.includes(month)) {
    // Set the src to one of the randomly chosen images
    document.querySelectorAll(".falling-svg").forEach((flake) => {
      // Choose one at random
      const randomAsset =
        snowflakeAssets[Math.floor(Math.random() * snowflakeAssets.length)];

      flake.src = randomAsset;
    });
  } else if (springMonths.includes(month)) {
    document.querySelectorAll(".falling-svg").forEach((petal) => {
      petal.src = "images/cherry-blossoms.svg";
    });
  } else if (summerMonths.includes(month)) {
    document.querySelectorAll(".falling-svg").forEach((icecream) => {
      icecream.src = "images/ice-cream-1-svgrepo-com.svg";
    });
  } else {
    document.querySelectorAll(".falling-svg").forEach((leaf) => {
      leaf.src = "images/leaf.svg";
    });
  }
}

seasonsChange();

const workHistory = [
  {
    company: "BRG (Berkeley Research Group)",
    role_and_dates: "Junior Software Engineer, Chicago, IL December 2026 - Present",
    job_functions: [
      "Develop, test, and maintain automation and AI-enabled solutions, APIs, and integrations that streamline workflows across Finance, Human Resources, Accounting, Payroll, and Legal",
      "Partner with business stakeholders to gather requirements, document pain points, and identify opportunities for automation and process optimization",
      "Build and support integrations between enterprise systems, and troubleshoot application, integration, and performance issues",
      "Write secure, well-documented code that follows coding standards and data governance requirements, and participate in code reviews, change management, and release processes",
    ],
  },
  {
    company: "Allegion",
    role_and_dates: "Software Engineer, Carmel, IN May 2026 - August 2026",
    job_functions: [
      "Automated a manual CSV file upload process for a manufacturing application by building a direct database load that read data from AX and another internal database, reducing repetitive manual steps",
      "Optimized the underlying database query to reduce processing time from 5 minutes to just over 1 minute",
      "Developed new UI features and enhancements for internal manufacturing operations applications using C# and Blazor/Razor",
      "Created and maintained Power BI reports to support manufacturing operations and evolving business needs",
      "Updated data sources, SQL credentials, and queries across 200+ SSRS reports and Excel files, as part of a Unicel to Allegion M&A server migration",
      "Collaborated with stakeholders to understand their needs and translated them into technical solutions within the Microsoft ecosystem (Visual Studio, Azure DevOps, C#)",
    ],
  },
  {
    company: "Meta x MLH Fellowship",
    role_and_dates:
      "Production Engineer (Site Reliability Engineer) Fellow, Remote June 2025 - September 2025",
    job_functions: [
      "Selected for the highly competitive Meta x MLH Fellowship, with an acceptance rate of just 2.5%, to contribute to impactful real-world infrastructure projects",
      "Engineered and deployed a scalable, containerized application using Docker and Nginx on DigitalOcean",
      "Automated CI/CD pipelines with GitHub Actions to improve deployment speed and reliability",
      "Administered Linux servers, wrote Bash scripts, and monitored system performance to ensure uptime",
      "Implemented unit tests to validate key application functionality",
      "Partnered with Meta engineers to implement production-grade infrastructure and best practices",
    ],
  },
  {
    company: "Build Carolina Academy",
    role_and_dates: "Teaching Assistant, Remote April 2025 - August 2025",
    job_functions: [
      "Assisted 7 students in a 20-week part-time coding bootcamp with assignments and technical challenges, providing one-on-one and small group support",
      "Addressed student questions, escalating unresolved issues to the instructor or relevant staff",
      "Fostered collaboration by connecting students with similar challenges and guiding peer-to-peer problem solving",
      "Collaborated with the instructor to develop and review content, ensuring all materials were approved prior to distribution",
      "Gained hands-on experience with foundational Python, React, FastAPI, and Supabase/PostgreSQL",
    ],
  },
  {
    company: "Everyone Can Code Chicago",
    role_and_dates: "iOS App Developer Intern, Chicago, IL June 2024 - August 2024",
    job_functions: [
      "Collaborated with a team of 3 developers to design and implement iOS app features",
      "Created wireframes and storyboards in Figma to explore early product concepts",
      "Built interactive user interfaces using SwiftUI and MapKit",
      "Delivered a Minimum Viable Product (MVP) pitch to Apple executives",
      "Used Git for version control in a team-based development environment",
    ],
  },
  {
    company: "Discovery Partners Institute",
    role_and_dates:
      "Software Developer Apprentice, Chicago, IL February 2024 - May 2024",
    job_functions: [
      "Developed scalable full-stack applications using Ruby on Rails and PostgreSQL, applying object-oriented programming principles and a problem-first approach",
      "Executed weekly sprint deliverables in an agile environment, participating in daily stand-ups and retrospectives",
      "Implemented front-end features with HTML, CSS, and jQuery, ensuring responsive and user-friendly interfaces",
      "Utilized AWS for image storage, enhancing application functionality and performance",
      "Wrote clean, maintainable code by following industry best practices",
      "Managed Git repositories, including branching, merging, and pull requests both independently and in team-based challenges",
    ],
  },
];

function populateWorkExperience() {
  let workHistoryContainer = document.querySelector(".work-history");

  workHistory.forEach((job, index) => {
    const div = document.createElement("div");

    div.classList.add("timeline-item");

    if (index % 2 == 0) {
      div.classList.add("left");
    } else {
      div.classList.add("right");
    }

    const innerDiv = document.createElement("div");

    innerDiv.classList.add("content");

    let header = document.createElement("h3");

    header.className = "company";

    header.textContent = job.company;

    innerDiv.append(header);

    let em = document.createElement("em");

    em.className = "role-and-dates";

    em.textContent = job.role_and_dates;

    innerDiv.append(em);

    let ul = document.createElement("ul");

    job.job_functions.forEach((jobFunction) => {
      let li = document.createElement("li");

      li.className = "job-function";

      li.textContent = jobFunction;

      ul.append(li);
    });

    innerDiv.append(ul);
    div.append(innerDiv);
    workHistoryContainer.append(div);
  });
}

if (document.querySelector(".work-history")) {
  populateWorkExperience();
}

function dropdownAnimation() {
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".menu-button");
    button.addEventListener("click", function (event) {
      const activeState = document.querySelector(".menu-content");

      const icon = document.querySelector("i");

      if (activeState.classList.toggle("is-active")) {
        icon.classList.replace("fa-bars", "fa-x");
      } else if (activeState) {
        icon.classList.replace("fa-x", "fa-bars");
      }
    });
  });
}

dropdownAnimation();

function switchModes() {
  let darkMode = document.getElementById("theme-toggle");

  // Restore saved theme
  let savedTheme = localStorage.getItem("data-theme");

  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);

    let button = document.querySelector("#theme-toggle");
    let icon = button.querySelector("i");

    if (savedTheme === "dark") {
      icon.classList.replace("fa-moon", "fa-sun");
    }
  }

  darkMode.addEventListener("click", function () {
    let theme = document.documentElement.getAttribute("data-theme");

    let button = document.querySelector("#theme-toggle");

    let icon = button.querySelector("i");

    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "dark");

      icon.classList.replace("fa-moon", "fa-sun");

      // Save dark mode
      localStorage.setItem("data-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");

      icon.classList.replace("fa-sun", "fa-moon");

      // Save light mode
      localStorage.setItem("data-theme", "light");
    }
  });
}

switchModes();
