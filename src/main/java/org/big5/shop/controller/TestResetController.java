package org.big5.shop.controller;

import org.big5.shop.SeedDatabase;
import org.big5.shop.model.Database;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

/** Available only when the app is explicitly started in test mode. */
@RestController
@ConditionalOnProperty(name = "big5shop.testMode", havingValue = "true")
public class TestResetController {

    @PostMapping("/__test/reset")
    public String reset() {
        Database.resetAllData();
        SeedDatabase.seedDatabase();
        return "Test database reset and seeded";
    }
}
