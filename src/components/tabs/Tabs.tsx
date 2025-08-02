import { useState, type JSX } from "react";
import "./tabs.scss";
import { Plus, X } from "lucide-react";

type Item = {
    title: string;
    content: JSX.Element;
};

interface TabsProps {
    style?: "bookmarklet" | "switcher";
    items: Item[];
    activeTab: number;
    setItems: React.Dispatch<React.SetStateAction<Item[]>>;
}

export const Tabs = ({
    style = "bookmarklet",
    items,
    activeTab: initialActiveTab,
    setItems,
}: TabsProps) => {
    const [activeTab, setActiveTab] = useState(initialActiveTab);
    const [currentLength, setCurrentLength] = useState(items.length);
    const [draggedTabIndex, setDraggedTabIndex] = useState<number | null>(null);
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);

    const onDeleteClicked = (id: number) => {
        setItems((prev) => prev.filter((_, idx) => idx !== id));
    };

    const onAddTabClicked = () => {
        if (items.length < 10) {
            setItems((prev) => [
                ...prev,
                {
                    title: `Tab ${currentLength + 1}`,
                    content: <div>{`Content ${currentLength + 1}`}</div>,
                },
            ]);
            setCurrentLength((prev) => prev + 1);
        }
    };

    const handleDragStart = (index: number) => {
        setDraggedTabIndex(index);
    };

    const handleDragOver = (e: React.DragEvent, index: number) => {
        e.preventDefault();
        if (index !== hoverIndex) {
            setHoverIndex(index);
        }
    };

    const handleDrop = () => {
        if (
            draggedTabIndex === null ||
            hoverIndex === null ||
            draggedTabIndex === hoverIndex
        ) {
            setDraggedTabIndex(null);
            setHoverIndex(null);
            return;
        }

        const updatedItems = [...items];
        const [moved] = updatedItems.splice(draggedTabIndex, 1);
        updatedItems.splice(hoverIndex, 0, moved);
        setItems(updatedItems);

        if (activeTab - 1 === draggedTabIndex) {
            setActiveTab(hoverIndex + 1);
        } else if (
            draggedTabIndex < activeTab - 1 &&
            hoverIndex >= activeTab - 1
        ) {
            setActiveTab((prev) => prev - 1);
        } else if (
            draggedTabIndex > activeTab - 1 &&
            hoverIndex <= activeTab - 1
        ) {
            setActiveTab((prev) => prev + 1);
        }

        setDraggedTabIndex(null);
        setHoverIndex(null);
    };

    const handleDragEnd = () => {
        setDraggedTabIndex(null);
        setHoverIndex(null);
    };

    const renderItems = () => {
        const result: JSX.Element[] = [];

        if (
            draggedTabIndex !== null &&
            hoverIndex !== null &&
            draggedTabIndex !== hoverIndex
        ) {
            const tempItems = [...items];
            const [draggedItem] = tempItems.splice(draggedTabIndex, 1);
            tempItems.splice(hoverIndex, 0, draggedItem);

            tempItems.forEach((item, idx) => {
                if (draggedTabIndex !== null && idx === hoverIndex) {
                    result.push(
                        <div key="placeholder" className="tabs__placeholder" />
                    );
                }

                const originalIndex = items.indexOf(item);
                const isDragging = originalIndex === draggedTabIndex;

                result.push(
                    <div
                        key={`tab-${originalIndex}`}
                        draggable={!isDragging}
                        onDragStart={() => handleDragStart(originalIndex)}
                        onDragOver={(e) => handleDragOver(e, idx)}
                        onDrop={handleDrop}
                        onDragEnd={handleDragEnd}
                        className={`tabs__container--item ${style} ${
                            originalIndex === activeTab - 1 ? "active" : ""
                        }`}
                        style={{ opacity: isDragging ? 0.5 : 1 }}
                    >
                        <span onClick={() => setActiveTab(originalIndex + 1)}>
                            {item.title}
                        </span>
                        <X
                            className="tabs__container--item__delete-btn"
                            onClick={() => onDeleteClicked(originalIndex)}
                        />
                    </div>
                );
            });
        } else {
            items.forEach((item, idx) => {
                result.push(
                    <div
                        key={`tab-${idx}`}
                        draggable
                        onDragStart={() => handleDragStart(idx)}
                        onDragOver={(e) => handleDragOver(e, idx)}
                        onDrop={handleDrop}
                        onDragEnd={handleDragEnd}
                        className={`tabs__container--item ${style} ${
                            idx === activeTab - 1 ? "active" : ""
                        }`}
                    >
                        <span onClick={() => setActiveTab(idx + 1)}>
                            {item.title}
                        </span>
                        <X
                            className="tabs__container--item__delete-btn"
                            onClick={() => onDeleteClicked(idx)}
                        />
                    </div>
                );
            });
        }

        return result;
    };

    return (
        <div className="tabs">
            <div className="tabs__container">
                {renderItems()}
                {items.length < 10 && (
                    <div className="tabs__container--add-btn">
                        <Plus onClick={onAddTabClicked} />
                    </div>
                )}
            </div>
            <div className="tabs__content">{items[activeTab - 1]?.content}</div>
        </div>
    );
};
