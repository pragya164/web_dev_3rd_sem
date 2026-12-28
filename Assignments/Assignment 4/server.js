
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema, GraphQLError } = require('graphql');

const app = express();
const PORT = 4000;

// Sample train data
let trains = [
    {
        id: '1',
        trainNumber: '12001',
        name: 'Shatabdi Express',
        source: 'Delhi',
        destination: 'Lucknow',
        availableSeats: 5
    },
    {
        id: '2',
        trainNumber: '12951',
        name: 'Rajdhani Express',
        source: 'Delhi',
        destination: 'Mumbai',
        availableSeats: 3
    },
    {
        id: '3',
        trainNumber: '12555',
        name: 'Gorakhdham Express',
        source: 'Delhi',
        destination: 'Gorakhpur',
        availableSeats: 4
    }
];

let passengers = [];
let bookings = [];
let pnrCounter = 1001;

// GraphQL Schema
const schema = buildSchema(`
    enum SeatClass {
        SLEEPER
        AC_3
        AC_2
    }

    type Train {
        id: ID!
        trainNumber: String!
        name: String!
        source: String!
        destination: String!
        availableSeats: Int!
    }

    type Passenger {
        id: ID!
        name: String!
        age: Int!
        bookings: [Booking!]!
    }

    type Booking {
        pnr: String!
        train: Train!
        passenger: Passenger!
        seatClass: SeatClass!
        status: String!
    }

    input BookingInput {
        trainId: ID!
        passengerId: ID
        passengerName: String
        passengerAge: Int
        seatClass: SeatClass!
    }

    type Query {
        searchTrains(source: String!, destination: String!): [Train!]!
        bookingByPNR(pnr: String!): Booking
    }

    type Mutation {
        bookTicket(input: BookingInput!): Booking!
        cancelTicket(pnr: String!): Booking!
    }
`);

// Resolvers
const root = {
    searchTrains: ({ source, destination }) => {
        return trains.filter(train =>
            train.source.toLowerCase() === source.toLowerCase() &&
            train.destination.toLowerCase() === destination.toLowerCase()
        );
    },

    bookingByPNR: ({ pnr }) => {
        const booking = bookings.find(b => b.pnr === pnr);
        if (!booking) {
            throw new GraphQLError('Booking not found!');
        }
        return booking;
    },

    bookTicket: ({ input }) => {
        const train = trains.find(t => t.id === input.trainId);

        if (!train) {
            throw new GraphQLError('Train not found!');
        }

        if (train.availableSeats <= 0) {
            throw new GraphQLError('No seats available!');
        }

        let passenger;

        if (input.passengerId) {
            passenger = passengers.find(p => p.id === input.passengerId);

            if (!passenger) {
                throw new GraphQLError('Passenger not found!');
            }
        } else {
            if (!input.passengerName || input.passengerAge == null) {
                throw new GraphQLError('Passenger name and age are required!');
            }

            passenger = {
                id: String(passengers.length + 1),
                name: input.passengerName,
                age: input.passengerAge,
                bookings: []
            };

            passengers.push(passenger);
        }

        const pnr = 'PNR' + pnrCounter++;

        const booking = {
            pnr,
            train,
            passenger,
            seatClass: input.seatClass,
            status: 'CONFIRMED'
        };

        bookings.push(booking);
        passenger.bookings.push(booking);
        train.availableSeats--;

        return booking;
    },

    cancelTicket: ({ pnr }) => {
        const booking = bookings.find(b => b.pnr === pnr);

        if (!booking) {
            throw new GraphQLError('Booking not found!');
        }

        if (booking.status === 'CANCELLED') {
            throw new GraphQLError('Ticket is already cancelled!');
        }

        booking.status = 'CANCELLED';
        booking.train.availableSeats++;

        return booking;
    }
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true
}));

app.listen(PORT, () => {
    console.log(`Railway GraphQL Server running at http://localhost:${PORT}/graphql`);
    console.log(`Port: ${PORT}`);
});
