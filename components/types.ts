export interface SnakeEntity {
  body: number[][];
  direction: string;
  renderer: React.ComponentType<any>;
}

export interface FoodEntity {
  position: number[];
  renderer: React.ComponentType<any>;
}

export interface GameEntities {
  snake: SnakeEntity;
  food: FoodEntity;
}
