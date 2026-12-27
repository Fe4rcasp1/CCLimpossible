// Ratings follow the ranked order supplied for Impossible CCL.
export const impossibleRatings = ["rate","rate","rate","featured","rate","featured","featured","epic","featured","rate","epic","featured","epic","featured","legendary","featured","epic","epic","epic","featured","legendary","epic","rate","rate","legendary","epic","featured","legendary","legendary","legendary","legendary","featured","featured","featured","featured","epic","mythic","rate","rate","featured","featured","featured","featured","epic","legendary","legendary"];
export const platformerRatings = ["featured", "rate"];
export function getImpossibleRating(index, platformer = false) {
    return (platformer ? platformerRatings : impossibleRatings)[index] || null;
}
