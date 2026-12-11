const db = require('../../src/persistence');
const countDoneItems = require('../../src/routes/countDoneItems');

jest.mock('../../src/persistence', () => ({
    getItems: jest.fn(),
}));

// 1. GET /api/count-done renvoie { terminees: <nombre> }
test('renvoie le nombre de tâches terminées', async () => {
    const req = {};
    const res = { send: jest.fn() };

    db.getItems.mockResolvedValue([
        { id: 1, name: 'Faire les courses', completed: true },
        { id: 2, name: 'Apprendre JavaScript', completed: true },
    ]);

    await countDoneItems(req, res);

    expect(res.send).toHaveBeenCalledWith({ terminees: 2 });
});

// 2. Une liste vide renvoie { terminees: 0 }
test('renvoie 0 si la liste est vide', async () => {
    const req = {};
    const res = { send: jest.fn() };

    db.getItems.mockResolvedValue([]);

    await countDoneItems(req, res);

    expect(res.send).toHaveBeenCalledWith({ terminees: 0 });
});

// 3. Les tâches non terminées ne sont pas comptées
test('ne compte pas les tâches non terminées', async () => {
    const req = {};
    const res = { send: jest.fn() };

    db.getItems.mockResolvedValue([
        { id: 1, name: 'Faire les courses', completed: true },
        { id: 2, name: 'Apprendre JavaScript', completed: false },
        { id: 3, name: 'Ranger la chambre', completed: false },
    ]);

    await countDoneItems(req, res);

    expect(res.send).toHaveBeenCalledWith({ terminees: 1 });
});
