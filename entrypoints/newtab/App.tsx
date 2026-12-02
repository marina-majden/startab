import { useEffect, useState, type ReactNode } from 'react';
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, rectSortingStrategy, sortableKeyboardCoordinates, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { DEFAULT_SETTINGS, type SectionId, type Settings } from '../../lib/types';
import { useStored } from '../../lib/storage';
import Background from '../../components/Background';
import Goal from '../../components/Goal';
import ClockWeather from '../../components/ClockWeather';
import TodoList from '../../components/Todo';
import MoodTracker from '../../components/MoodTracker';
import HabitTracker from '../../components/HabitTracker';
import SettingsPanel from '../../components/SettingsPanel';

const SPAN: Record<SectionId, string> = {
  goal: 'md:col-span-12', clock: 'md:col-span-5', todo: 'md:col-span-7', mood: 'md:col-span-12', habits: 'md:col-span-12',
};

function Sortable({ id, editing, children }: { id: SectionId; editing: boolean; children: ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled: !editing });
  return (
    <div ref={setNodeRef} className={`${SPAN[id]} relative`} style={{ transform: CSS.Transform.toString(transform), transition, zIndex: isDragging ? 10 : undefined }}>
      {editing && (
        <button className="btn absolute -top-3 left-3 z-10 cursor-grab !py-0" aria-label={`Move ${id} (space to pick up, arrows to move)`} {...attributes} {...listeners}>⠿ move</button>
      )}
      {children}
    </div>
  );
}

export default function App() {
  const [stored, setStored, ready] = useStored<Settings>('settings', DEFAULT_SETTINGS);
  const settings: Settings = { ...DEFAULT_SETTINGS, ...stored };
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [bgVersion, setBgVersion] = useState(0);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

  useEffect(() => { document.documentElement.dataset.theme = settings.theme; }, [settings.theme]);

  const content: Record<SectionId, ReactNode> = {
    goal: <Goal />, clock: <ClockWeather settings={settings} />, todo: <TodoList />, mood: <MoodTracker settings={settings} />, habits: <HabitTracker />,
  };
  const onDragEnd = (e: DragEndEvent) => {
    if (!e.over || e.active.id === e.over.id) return;
    const from = settings.order.indexOf(e.active.id as SectionId);
    const to = settings.order.indexOf(e.over.id as SectionId);
    setStored({ ...settings, order: arrayMove(settings.order, from, to) });
  };

  if (!ready) return null;
  return (
    <>
      <Background bg={settings.background} version={bgVersion} />
      <header className="fixed right-4 top-4 z-20 flex gap-2">
        <button className="btn" aria-pressed={editing} onClick={() => setEditing((v) => !v)}>{editing ? 'Done' : 'Edit layout'}</button>
        <button className="btn" aria-label="Settings" aria-expanded={open} onClick={() => setOpen((v) => !v)}>⚙ Settings</button>
      </header>
      {open && <SettingsPanel settings={settings} set={setStored} onBgChanged={() => setBgVersion((v) => v + 1)} onClose={() => setOpen(false)} />}
      <main className="mx-auto grid max-w-[1800px] grid-cols-1 gap-5 px-4 pb-10 pt-16 md:grid-cols-12 md:px-8">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
          <SortableContext items={settings.order} strategy={rectSortingStrategy}>
            {settings.order.map((id) => <Sortable key={id} id={id} editing={editing}>{content[id]}</Sortable>)}
          </SortableContext>
        </DndContext>
      </main>
    </>
  );
}
