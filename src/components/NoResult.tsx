import { Icon } from '@iconify/react';

export default function NoResult() {
    return (
        <div className="empty-result">
            <Icon icon="lucide:search-x" width={32} height={32} style={{
                color: "#94a3b8"
            }} />
            <p>該当するコマンドがありません</p>
            <p>別のキーワードで検索してみてください</p>
        </div>
    )
}
