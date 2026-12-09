const hobbies = ['Cooking', 'Sports'];

const personalData = [30, 'Max', {moreDetails: [] }];;

const analyticsData = [[1, 1.6], [-5.4, 2.1],];

for (const data of analyticsData)
{
    console.log(data);
    for ( const dataPoint of data)
    {
        console.log(dataPoint);
    }
}

console.log(personalData[1]);