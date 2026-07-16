import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity("todos")
export class Todo {
  @PrimaryColumn()
  id: string;

  @Column()
  text: string;

  @Column({ default: false })
  completed: boolean;

  @Column()
  createdAt: string;
}
