FROM  golang:1.16-rc

WORKDIR /usr/src/app

COPY . .

RUN go build .

RUN go test ./...

CMD ["./server"]

