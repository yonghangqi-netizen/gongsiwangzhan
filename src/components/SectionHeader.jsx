import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function SectionHeader({
  icon: Icon,
  title,
  description,
  accent = "blue",
  link
}) {
  return (
    <div className="section-header">
      <div>
        <div className="section-header-title">
          {Icon ? (
            <span className={`section-icon is-${accent}`}>
              <Icon size={20} />
            </span>
          ) : null}
          <h2>{title}</h2>
        </div>
        <p>{description}</p>
      </div>

      {link ? (
        <Link className={`section-link is-${accent}`} to={link}>
          查看全部
          <ArrowRight size={16} />
        </Link>
      ) : null}
    </div>
  );
}
