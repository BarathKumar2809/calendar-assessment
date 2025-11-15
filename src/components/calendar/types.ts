
export interface CalendarProps {
  date: Date;
}

export interface CalendarCell {
  date: Date;
  isCurrentMonth: boolean;
  isSelected: boolean;
}
