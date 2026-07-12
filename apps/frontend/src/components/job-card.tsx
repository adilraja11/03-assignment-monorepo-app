import { Link } from "@tanstack/react-router";

interface JobCardProps {
    id: string;
    jobTitle: string;
    company: string;
    location: string;
}

function JobCard(props: JobCardProps) {
  return (
    <div className="card w-full bg-neutral text-neutral-content card-md shadow-sm">
        <div className="card-body">
            <h2 className="card-title line-clamp-1">{props.jobTitle}</h2>
            <p>{props.company}</p>
            <p>{props.location}</p>
            <Link to="/jobs/$id" params={{ id: props.id }} className="justify-end card-actions">
                <button className="btn btn-soft btn-primary">Detail</button>
            </Link>
        </div>
    </div>
  )
}

export default JobCard;