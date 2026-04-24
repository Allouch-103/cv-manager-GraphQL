import { PubSub } from 'graphql-subscriptions';


export const PUB_SUB = 'PUB_SUB';

export const pubSubProvider = {
  provide: PUB_SUB,  // Token used for dependency injection
  useValue: new PubSub(),  // The actual PubSub instance
};