export const config = {
  port: Number(process.env.PORT) || 2012,
  graphqlPath: '/api',
} as const;