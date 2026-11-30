import Command from './Command';
import type { GitCommand } from '../data/gitCommand';

// todo Omit
// note TypeScriptのユーティリティ型。既存の型から特定のプロパティだけを除外することができる。
// * 型名はパスカルケースにするのが一般的
type Props = Omit<GitCommand, 'id'>;

// interface props {
//   category: string;
//   title: string;
//   description: string;
//   command: string;
// }

export default function GitCommandCard({ category, title, description, command }: Props) {
  return (
    <article className="card" data-category={category}>
      <header className="card__header">
        <h3>
          <span>{title}</span>
          <span>{category}</span>
        </h3>
      </header>
      <div className="card__body">
        <p>{description}</p>
        <Command command={command} />
      </div>
    </article>
  );
}
