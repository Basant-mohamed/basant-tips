import React from "react";
import Header from "../components/header/Header";
import CourseList from "../components/course/courseList/CourseList";
import FeedBack from "../components/feedBack/feedBack";
import OurTeam from "../components/ourTeam/OurTeam";
import StatList from "../components/statList/StatList";
import Submit from "../components/submit/Submit";
import { Course } from "../models/course";
import { Statistic } from "../models/statistic";
import { TeamMember } from "../models/teamMember";

const courses: Course[] = [
  {
    id: 1,
    name: "OOP & SOLID Principles",
    description:
      "Learn Object-Oriented Programming (OOP) and SOLID principles to write clean, scalable, and maintainable code with real-world examples and best practices.",
    icon: "fa fa-desktop",
  },
  {
    id: 2,
    name: "Design Patterns",
    description:
      "Master Design Patterns to build scalable, efficient, and reusable software. Learn proven solutions to common coding problems with real-world examples and best practices",
    icon: "fa fa-code",
  },
  {
    id: 3,
    name: "GenAI and JavaScript",
    description:
      "Explore Generative AI with JavaScript! Learn to build AI-powered applications, integrate machine learning models, and enhance creativity with real-world projects and best practices.",
    icon: "fa fa-server",
  },
];

const statistics: Statistic[] = [
  { id: 1, name: "Students", value: +500 },
  { id: 2, name: "Videos", value: +128 },
  { id: 3, name: "follower", value: +2000 },
];

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Basant Mohamed",
    imageUrl: "/images/basant.jpg",
    job: "Software Engineer",
    summary:
      "Experienced Software Engineer with over 8 years of expertise in designing, developing, and deploying high-quality software solutions. Founder of Basant's Tips, passionate about teaching and sharing knowledge.",
    facebook: "https://www.facebook.com/name",
    twitter: "https://twitter.com/name",
    instagram: "https://www.instagram.com/name/",
  },
];
function Home() {
  return (
    <>
      <Header />
      <CourseList courses={courses} />
      <StatList statistics={statistics} />
      <OurTeam teamMembers={teamMembers} />
      <FeedBack />
      <Submit />
    </>
  );
}

export default Home;
