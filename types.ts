
export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface Metric {
  label: string;
  value: string;
  suffix?: string;
}

export interface NavItem {
  label: string;
  icon: string;
}
