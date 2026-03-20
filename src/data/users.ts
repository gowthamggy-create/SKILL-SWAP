/**
 * Dummy user profiles used throughout the app.
 * Profiles are used for suggestions and for viewing other users.
 */
export type User = {
  id: string
  name: string
  profilePhoto?: string
  language: string
  whatIKnow: string[]
  whatIWantToLearn: string[]
}

export const users: User[] = [
  {
    id: 'arjun',
    name: 'Arjun',
    profilePhoto: '',
    language: 'English',
    whatIKnow: ['Branding'],
    whatIWantToLearn: ['UI/UX'],
  },
  {
    id: 'meera',
    name: 'Meera',
    profilePhoto: '',
    language: 'Tamil',
    whatIKnow: ['Illustration'],
    whatIWantToLearn: ['Branding'],
  },
  {
    id: 'priya',
    name: 'Priya',
    profilePhoto: 'https://placekitten.com/200/200',
    language: 'Hindi',
    whatIKnow: ['UI/UX'],
    whatIWantToLearn: ['Motion'],
  },
  {
    id: 'diego',
    name: 'Diego',
    profilePhoto: 'https://placekitten.com/201/201',
    language: 'Spanish',
    whatIKnow: ['Motion'],
    whatIWantToLearn: ['Product Design'],
  },
  {
    id: 'clara',
    name: 'Clara',
    profilePhoto: 'https://placekitten.com/202/202',
    language: 'French',
    whatIKnow: ['Product Design'],
    whatIWantToLearn: ['Graphic Design'],
  },
  {
    id: 'asha',
    name: 'Asha',
    profilePhoto: '',
    language: 'English',
    whatIKnow: ['Branding', 'UI/UX'],
    whatIWantToLearn: ['Motion'],
  },
  {
    id: 'liam',
    name: 'Liam',
    profilePhoto: '',
    language: 'English',
    whatIKnow: ['Motion', 'Product Design'],
    whatIWantToLearn: ['Branding'],
  },
]
