import { Column, Entity, Index } from 'typeorm';
import { DefaultStatus, UserRole } from '@/framework/constants/app.constant';
import { Base } from './base.entity';

@Entity('user')
@Index(['countryCode', 'mobileNumber'], {
  unique: true,
  where: 'country_code IS NOT NULL AND mobile_number IS NOT NULL',
})
export class User extends Base {
  @Column({
    name: 'email',
    type: 'varchar',
    length: 255,
    unique: true,
    nullable: true,
  })
  email: string;

  @Column({
    name: 'mobile_number',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  mobileNumber: string;

  @Column({ name: 'country_code', type: 'varchar', length: 5, nullable: true })
  countryCode: string;

  @Column({
    name: 'status',
    type: 'enum',
    enum: DefaultStatus,
    default: DefaultStatus.ACTIVE,
  })
  status: string;

  @Column({ name: 'role', type: 'enum', enum: UserRole })
  role: string;

  @Column({ name: 'full_name', type: 'varchar', length: 255, nullable: true })
  firstName: string;

  @Column({ name: 'last_name', type: 'varchar', length: 255, nullable: true })
  lastName: string;

  @Column({ name: 'profile_picture', type: 'text', nullable: true })
  profilePicture: string;

  @Column({ name: 'pin', type: 'varchar', length: 255, nullable: true })
  pin: string;

  @Column({
    name: 'last_login_at',
    nullable: true,
    type: 'timestamp with time zone',
  })
  lastLoginAt: Date;
}
