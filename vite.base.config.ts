export const sharedDependencies = {
  react: { singleton: true, requiredVersion: '^19.2.6' },
  'react-dom': { singleton: true, requiredVersion: '^19.2.6' },
  'react-router': { singleton: true, requiredVersion: '^7.15.1' },
  '@backoffice/shared': { singleton: true },
  zustand: { singleton: true, requiredVersion: '^4.0.0' },
};

export const sharedBuildOptions = {
  target: 'chrome89',
  sourcemap: true,
};
