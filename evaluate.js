describe('subject', function(){
    it('should do an action;', function(){
        const vals = transformToObjects([1, 2]);
        expect(vals).toEqual([{ val: 1 }, { val: 2}]);
    });
});