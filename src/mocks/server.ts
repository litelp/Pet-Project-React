import { HttpResponse, http } from 'msw'
import { setupServer } from 'msw/node'
import { BASE_URL } from '../constants';

export const server = setupServer(
    http.get(BASE_URL, ({ request }) => {
        const url = new URL(request.url);
        const name = url.searchParams.get('name');

        if (name === 'rick' || name === '') {
            return HttpResponse.json({
                results: [
                    {
                        name: 'Rick Sanchez',
                        status: 'alive',
                        species: 'Human',
                        type: '',
                        location: { name: 'Earth'},
                        image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
                    }
                ]
            });
        }

        return HttpResponse.json({ results: [] }, { status: 404 });
    })
);

export const serverWithError = setupServer(
    http.get(BASE_URL, () => {
        return HttpResponse.error();
    })
);