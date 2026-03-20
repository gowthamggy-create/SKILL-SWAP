/**
 * Dummy match data to power the Matches screen.
 * In a real app, this would be returned from an API.
 */
export type Match = {
  id: string
  teaches: string
  wants: string
  name: string
}

export const matches: Match[] = [
  {
    id: '1',
    name: 'Alex',
    teaches: 'Branding',
    wants: 'UI/UX',
  },
  {
    id: '2',
    name: 'Taylor',
    teaches: 'Motion',
    wants: 'Product Design',
  },
  {
    id: '3',
    name: 'Sam',
    teaches: 'Illustration',
    wants: 'Graphic Design',
  },
]
