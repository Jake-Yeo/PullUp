/** Seed user Auth0 IDs — pass via `x-test-auth-id` when NODE_ENV=test. */
export const TEST_AUTH = {
    alice: 'auth0|6a50a6f0ca7024dab33e7fda',
    bob: 'auth0|6a50a77c819f85c20a6efbb2',
    charlie: 'auth0|6a50a791ca7024dab33e8052',
    joe: 'auth0|6a50a7adca7024dab33e8066',
    diana: 'auth0|6a50a7c1819f85c20a6efbe4',
    eve: 'auth0|6a50a7daca7024dab33e808c',
};

export function asUser(authId) {
    return { 'x-test-auth-id': authId };
}
