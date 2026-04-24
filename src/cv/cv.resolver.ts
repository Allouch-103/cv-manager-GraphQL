import {
  Resolver,
  Query,
  Mutation,
  Args,
  ID,
  ResolveField,
  Parent,
  Subscription,
  Context,
} from '@nestjs/graphql';
import { Inject } from '@nestjs/common';
import { Cv } from './entities/cv.entity';
import { CvService } from './cv.service';
import { CreateCvInput } from './dto/create-cv.input';
import { UpdateCvInput } from './dto/update-cv.input';
import { User } from '../user/entities/user.entity';
import { Skill } from '../skill/entities/skill.entity';
import { UserService } from '../user/user.service';
import { SkillService } from '../skill/skill.service';
import { PUB_SUB } from './pubsub.provider';
import { PubSub } from 'graphql-subscriptions';

// Subscription event names (constants prevent typos)
const CV_ADDED = 'cvAdded';
const CV_UPDATED = 'cvUpdated';
const CV_DELETED = 'cvDeleted';

// @Resolver(() => Cv) → This resolver handles the Cv type
@Resolver(() => Cv)
export class CvResolver {
  constructor(
    private readonly cvService: CvService,
    private readonly userService: UserService,
    private readonly skillService: SkillService,
    // Inject our PubSub instance using the token we defined
    @Inject(PUB_SUB) private readonly pubSub: PubSub,
  ) {}

  // ==================== QUERIES ====================

  // Get all CVs
  @Query(() => [Cv], { name: 'cvs' })
  async findAll(): Promise<Cv[]> {
    return this.cvService.findAll();
  }

  // Get one CV by ID
  // @Args extracts the argument from the GraphQL query
  @Query(() => Cv, { name: 'cv' })
  async findOne(@Args('id', { type: () => ID }) id: string): Promise<Cv> {
    return this.cvService.findOne(id);
  }

  // ==================== FIELD RESOLVERS ====================
  // These run automatically when the client requests the 'owner' or 'skills' field

  // @ResolveField → Resolves a specific field of the parent type (Cv)
  // @Parent → Gives us access to the parent Cv object
  @ResolveField(() => User, { name: 'owner' })
  async resolveOwner(@Parent() cv: Cv): Promise<User | null> {
    // cv.ownerId is the foreign key - we use it to find the actual User
    return this.userService.findById(cv.ownerId);
  }

  @ResolveField(() => [Skill], { name: 'skills' })
  async resolveSkills(@Parent() cv: Cv): Promise<Skill[]> {
    return this.cvService.getSkills(cv.id);
  }

  // ==================== MUTATIONS ====================

  // @Mutation → This is a GraphQL Mutation (equivalent to POST/PUT/DELETE in REST)
  @Mutation(() => Cv, { name: 'createCv' })
  async createCv(
    @Args('createCvInput') createCvInput: CreateCvInput,
  ): Promise<Cv> {
    const newCv = await this.cvService.create(createCvInput);

    // Publish event: notify all subscribers that a new CV was added
    await this.pubSub.publish(CV_ADDED, { cvAdded: newCv });

    return newCv;
  }

  @Mutation(() => Cv, { name: 'updateCv' })
  async updateCv(
    @Args('updateCvInput') updateCvInput: UpdateCvInput,
  ): Promise<Cv> {
    const updatedCv = await this.cvService.update(updateCvInput);

    // Publish event: notify all subscribers that a CV was updated
    await this.pubSub.publish(CV_UPDATED, { cvUpdated: updatedCv });

    return updatedCv;
  }

  @Mutation(() => Cv, { name: 'removeCv' })
  async removeCv(@Args('id', { type: () => ID }) id: string): Promise<Cv> {
    const deletedCv = await this.cvService.remove(id);

    // Publish event: notify all subscribers that a CV was deleted
    await this.pubSub.publish(CV_DELETED, { cvDeleted: deletedCv });

    return deletedCv;
  }

  // ==================== SUBSCRIPTIONS ====================


  @Subscription(() => Cv, { name: 'cvAdded' })
  cvAdded() {
    // asyncIterator listens for events published under CV_ADDED
    return this.pubSub.asyncIterableIterator(CV_ADDED);
  }

  @Subscription(() => Cv, { name: 'cvUpdated' })
  cvUpdated() {
    return this.pubSub.asyncIterableIterator(CV_UPDATED);
  }

  @Subscription(() => Cv, { name: 'cvDeleted' })
  cvDeleted() {
    return this.pubSub.asyncIterableIterator(CV_DELETED);
  }
}