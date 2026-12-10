const members = {
    teamName: 'Blue Rockets',
    people: ['Max', 'Manuel'],
    getTeamMembers(){
        this.people.forEach((p) => {
            console.log(p + ' - ' + this.teamName);
        });
    }
};

members.getTeamMembers();