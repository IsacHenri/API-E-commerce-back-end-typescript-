import {Entity,PrimaryColumn,Column,CreateDateColumn,UpdateDateColumn} from "typeorm";
import { v4 as uuid } from "uuid";

@Entity("clients")
class Client{
    @PrimaryColumn()
    readonly id!: string;
    @Column()
    name!: string;
    @Column()
    phone!: string;
    @Column()
    email!: string;
    @Column()
    admin!: boolean;
    @Column()
    adress!: string;
    @Column()
    neightboor!: string;
    @Column()
    city!: string;
    @Column()
    state!: string;
    @CreateDateColumn()
    created_at!: Date;
    @UpdateDateColumn()
    updated_at!: Date;
    constructor(){
        if(!this.id){
            this.id = uuid();
        }
    }
}

export { Client };