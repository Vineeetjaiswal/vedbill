const profile = d.included.find(x => x.$type === 'com.linkedin.voyager.dash.identity.profile.Profile');
const connection = d.included.find(x => x.$type === 'com.linkedin.voyager.dash.relationships.Connection');
const avatar = profile?.profilePicture?.displayImageReferenceResolutionResult?.vectorImage;
const largest = avatar?.artifacts?.reduce((a, b) => (b.width > a.width ? b : a), avatar.artifacts[0]);

const result = {
  firstName: profile?.firstName,
  lastName: profile?.lastName,
  headline: profile?.headline,
  publicIdentifier: profile?.publicIdentifier,
  address: profile?.address, //todo
  emailAddress: profile?.address, // valid no need to change
  phone: profile?.phoneNumbers?.[0]?.phoneNumber?.number,
  birthDate: profile?.birthDateOn ? `${profile.birthDateOn.day}/${profile.birthDateOn.month}` : null,
  avatarUrl: largest ? avatar.rootUrl + largest.fileIdentifyingUrlPathSegment : null,
  connected: connection ? new Date(connection.createdAt).toISOString() : null
};

console.log(result);