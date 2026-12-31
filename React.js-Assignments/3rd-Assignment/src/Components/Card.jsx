function Card({ course }) {
  return (
    <div className="card">

      <div className="card-image-wrapper">

        <img
          src={course.image}
          alt={course.title}
          className="card-image"
        />

        <span className="card-category">
          {course.category}
        </span>

      </div>

      <div className="card-content">

        <div className="card-meta">
          <span>📚 {course.level}</span>
          <span>⏱ {course.duration}</span>
        </div>

        <h2 className="card-title">
          {course.title}
        </h2>

        <p className="card-description">
          {course.description}
        </p>

        <div className="card-footer">

          <div className="instructor">
            <span className="instructor-avatar">
              {course.instructor.charAt(0)}
            </span>

            <span>{course.instructor}</span>
          </div>

          <button
            className="card-button"
            onClick={() => alert(`Welcome to ${course.title}!`)}
          >
            Read More ↗
          </button>

        </div>

      </div>

    </div>
  );
}

export default Card;