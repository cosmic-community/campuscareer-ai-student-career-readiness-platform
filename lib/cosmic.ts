import { createBucketClient } from '@cosmicjs/sdk'

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
})

// Helper function to safely fetch objects with 404 handling
export async function safelyFetchObjects<T>(params: {
  type: string;
  query?: Record<string, any>;
  props?: string[];
  depth?: number;
  limit?: number;
  skip?: number;
}): Promise<T[]> {
  try {
    const queryBuilder = cosmic.objects.find({ type: params.type, ...params.query });
    
    if (params.props) {
      queryBuilder.props(params.props);
    }
    
    if (params.depth !== undefined) {
      queryBuilder.depth(params.depth);
    }
    
    if (params.limit) {
      queryBuilder.limit(params.limit);
    }
    
    if (params.skip) {
      queryBuilder.skip(params.skip);
    }
    
    const response = await queryBuilder;
    return response.objects as T[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error(`Failed to fetch ${params.type}`);
  }
}

// Helper function to safely fetch a single object
export async function safelyFetchOne<T>(params: {
  type: string;
  slug: string;
  props?: string[];
  depth?: number;
}): Promise<T | null> {
  try {
    const queryBuilder = cosmic.objects.findOne({
      type: params.type,
      slug: params.slug,
    });
    
    if (params.props) {
      queryBuilder.props(params.props);
    }
    
    if (params.depth !== undefined) {
      queryBuilder.depth(params.depth);
    }
    
    const response = await queryBuilder;
    return response.object as T;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error(`Failed to fetch ${params.type} with slug ${params.slug}`);
  }
}