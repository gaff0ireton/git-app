import clsx from "clsx";
import type { FilterCategory } from "./GitCommandApp"

type FilterProps = {
    category: FilterCategory,
    setCategory: (value: FilterCategory) => void
}

type CategoryItem = {
    label: string,
    value: FilterCategory
}

const categories: CategoryItem[] = [
    { label: 'All', value: 'all' },
    { label: 'Basic', value: 'basic' },
    { label: 'Branch', value: 'branch' },
    { label: 'Commit', value: 'commit' },
    { label: 'Tag', value: 'tag' },
    { label: 'Remote', value: 'remote' },
    { label: 'Stash', value: 'stash' },
    { label: 'Undo', value: 'undo' },
];

export default function Filter({ category, setCategory }: FilterProps) {
    return (
        <div className="command-filter__nav" role="group">
            <ul className="command-filter__list">
                {
                    categories.map((item) => (
                        <li>
                            <button
                                className={clsx(
                                    'filter-button',
                                    {
                                        'is-active': category === item.value
                                    },
                                )}
                                onClick={() => setCategory(item.value)}
                                type="button"
                                data-category={item.value}
                                aria-pressed={category === item.value}
                            >
                                {item.label}
                            </button>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}
