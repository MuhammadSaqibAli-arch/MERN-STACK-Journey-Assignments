import Card from "./Card";

function CardList() {

  const courses = [
    {
      id: 1,
      title: "Frontend Development",
      category: "Development",
      description:
        "Learn HTML, CSS, JavaScript and React to build beautiful and interactive websites.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
      level: "Beginner",
      duration: "8 Weeks",
      instructor: "John Smith",
    },

    {
      id: 2,
      title: "Mobile App Development",
      category: "Mobile",
      description:
        "Explore mobile application development and create powerful Android and iOS applications.",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600",
      level: "Intermediate",
      duration: "10 Weeks",
      instructor: "Sarah Khan",
    },

    {
      id: 3,
      title: "UI/UX Design",
      category: "Design",
      description:
        "Master user interface and user experience design with modern design principles.",
      image:
        "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600",
      level: "Beginner",
      duration: "6 Weeks",
      instructor: "David Miller",
    },

    {
      id: 4,
      title: "Backend Development",
      category: "Development",
      description:
        "Learn Node.js, Express.js, databases and REST APIs to build powerful backends.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600",
      level: "Advanced",
      duration: "12 Weeks",
      instructor: "Michael Lee",
    },

    {
      id: 5,
      title: "Cloud Computing",
      category: "Technology",
      description:
        "Understand cloud infrastructure, deployment and modern cloud technologies.",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
      level: "Intermediate",
      duration: "9 Weeks",
      instructor: "Robert Wilson",
    },

    {
      id: 6,
      title: "Cyber Security",
      category: "Security",
      description:
        "Discover cybersecurity fundamentals, network security and digital protection.",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
      level: "Advanced",
      duration: "11 Weeks",
      instructor: "Alex Johnson",
    },
  ];

  return (
    <section className="courses-section" id="courses">

      <div className="section-header">

        <div>
          <span className="section-label">
            EXPLORE OUR PROGRAMS
          </span>

          <h2>
            Learn Skills That
            <span> Build Your Future.</span>
          </h2>

          <p>
            Discover industry-focused courses designed to help
            you grow and succeed in technology.
          </p>
        </div>

        <div className="course-counter">
          <strong>{courses.length.toString().padStart(2, "0")}</strong>
          <span>Available Courses</span>
        </div>

      </div>

      <div className="card-container">

        {courses.map((course) => (
          <Card key={course.id} course={course} />
        ))}

      </div>

    </section>
  );
}

export default CardList;