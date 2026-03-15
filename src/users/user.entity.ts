import { AfterInsert, AfterRemove, AfterUpdate, Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    email: string;

    @Column()
    password: string;

    @AfterInsert() // Executes after inserting a new user into the database
    logInsert() {
        console.log('Inserted user with id: ', this.id);
    }

    @AfterUpdate() // Executes after updating a user in the database
    logUpdate() {
        console.log('Updated user with id: ', this.id);
    }

    @AfterRemove() // Executes after removing a user from the database
    logRemove() {
        console.log('Removed user with id: ', this.id);
    }
}