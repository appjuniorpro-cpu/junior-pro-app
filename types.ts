export enum UserRole {
  PLAYER = 'Igrač',
  PARENT = 'Roditelj',
  COACH = 'Trener',
  CLUB = 'Klub'
}

export enum ToolType {
  PROFILE = 'Profile',
  TRAINER = 'Osobni Trener',
  MENTAL = 'Mentalna Podrška',
  PLANNER = 'Planer',
  NUTRITION = 'Nutricionist',
  STATS = 'Statistika'
}

export interface ToolCardData {
  id: string;
  type: ToolType;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  tags: string[];
}

export interface Partner {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  cta: string;
}
