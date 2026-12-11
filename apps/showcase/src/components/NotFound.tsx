import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <p>这个页面或作品不存在。</p>
      <Link to="/" className="button-back">
        <ArrowLeft size={16} />
        返回 Gallery
      </Link>
    </main>
  );
}
