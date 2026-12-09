CC      ?= gcc
CFLAGS  ?= -std=c11 -Wall -Wextra -O2
CFLAGS  += -Iinclude
LDFLAGS += -pthread

CORE = src/model.c src/banker.c src/detection.c src/recovery.c \
       src/simulator.c src/scenario.c src/trace.c

.PHONY: all test demo ornekler clean

all: bin/deadlock bin/gercek_deadlock

bin:
	mkdir -p bin output

bin/deadlock: $(CORE) src/main.c include/*.h | bin
	$(CC) $(CFLAGS) $(CORE) src/main.c -o $@

bin/test_algorithms: $(CORE) tests/test_algorithms.c include/*.h | bin
	$(CC) $(CFLAGS) $(CORE) tests/test_algorithms.c -o $@

bin/gercek_deadlock: demo/gercek_deadlock.c | bin
	$(CC) $(CFLAGS) $< -o $@ $(LDFLAGS)

test: bin/test_algorithms
	./bin/test_algorithms

# Görselleştiricinin hazır örneklerini simülatörün gerçek çıktısından üretir
ornekler: bin/deadlock
	sh tools/ornekleri_uret.sh

demo: bin/gercek_deadlock
	./bin/gercek_deadlock cozum 5

clean:
	rm -rf bin
